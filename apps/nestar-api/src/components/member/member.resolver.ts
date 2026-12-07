import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { LoginInput, MemberInput } from '../../libs/dto/member/member.input.js';
import { Member } from '../../libs/dto/member/member.js';
import { MemberService } from './member.service.js';

@Resolver()
export class MemberResolver {
	constructor(private readonly memberService: MemberService) {}

	@Mutation(() => Member)
	public async signup(@Args('input') input: MemberInput): Promise<Member> {
		console.log('signup');
		console.log('SIGNUP INPUT:', input);
		return this.memberService.signup(input);
	}

	@Mutation(() => Member)
	public async login(@Args('input') input: LoginInput): Promise<Member> {
		console.log('login');
		console.log('LOGIN INPUT:', input);
		return this.memberService.login(input);
	}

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
