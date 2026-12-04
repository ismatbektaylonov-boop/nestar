import { InternalServerErrorException, UsePipes, ValidationPipe } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberInput } from '../../libs/dto/member/member.input.js';
import { Member } from '../../libs/dto/member/member.js';
import { MemberService } from './member.service.js';

@Resolver()
export class MemberResolver {
	constructor(private readonly memberService: MemberService) {}

	@Mutation(() => Member)
	@UsePipes(ValidationPipe)
	public async signup(@Args('input') input: MemberInput): Promise<Member> {
		try {
			console.log('signup');
			console.log('INPUT:::', input);
			return this.memberService.signup(input);
		} catch (err) {
			console.log('ERROR signup', err);
			throw new InternalServerErrorException(err);
		}
	}

	// @Mutation(() => Member)
	// public async login(@Args("input") input: LoginInput): Promise<Member> {
	//     try {
	//         console.log("login")
	//         console.log("LOGININPUT:::", input)
	//         return this.memberService.login()
	//     } catch (err) {
	//         console.log("ERROR signup", err)
	//         throw new InternalServerErrorException(err)
	//     }
	// }

	@Mutation(() => String)
	public async updateMember(): Promise<String> {
		console.log('updateMember');
		return this.memberService.updateMember();
	}

	@Query(() => String)
	public async getMember(): Promise<String> {
		console.log('getMember');
		return this.memberService.getMember();
	}
}
