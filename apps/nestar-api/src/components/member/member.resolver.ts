import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { ObjectId } from 'mongoose';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input.js';
import { Member } from '../../libs/dto/member/member.js';
import { AuthMember } from '../auth/decorators/authMember.decorator.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { MemberService } from './member.service.js';

@Resolver()
export class MemberResolver {
	constructor(private readonly memberService: MemberService) {}

	@Mutation(() => Member)
	public async signup(@Args('input') input: MemberInput): Promise<Member> {
		console.log('Mutation: signup:', input);
		return this.memberService.signup(input);
	}

	@Mutation(() => Member)
	public async login(@Args('input') input: LoginInput): Promise<Member> {
		console.log('Mutation: login:', input);
		return this.memberService.login(input);
	}

	@UseGuards(AuthGuard)
	@Mutation(() => String) // @ts-ignore
	public async updateMember(@AuthMember('_id') memberId: ObjectId): Promise<String> {
		console.log('updateMember');
		return this.memberService.updateMember();
	}

	@Query(() => String)
	public async getMember(): Promise<String> {
		console.log('getMember');
		return this.memberService.getMember();
	}

	// ADMIN
	//Authorization: Admin
	@Mutation(() => String)
	public async getAllMembersByAdmin(): Promise<string> {
		return await this.memberService.getAllMembersByAdmin();
	}

	//Authorization: Admin
	@Mutation(() => String)
	public async updateMemberByAdmin(): Promise<string> {
		console.log('Mutation: updateMemberByAdmin');
		return await this.memberService.updateMemberByAdmin();
	}
}
